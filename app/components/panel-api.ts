export class PanelRequestError extends Error {
  constructor(message: string, public status: number) { super(message); this.name = "PanelRequestError"; }
}

export async function panelRequest<T = Record<string, unknown>>(action: string, options: RequestInit = {}, csrf = "", notify = true, query:Record<string,string|number> = {}): Promise<T> {
  return requestPanelEndpoint<T>(`/api/index.php?${new URLSearchParams({action,...Object.fromEntries(Object.entries(query).map(([key,value])=>[key,String(value)]))})}`,options,csrf,notify);
}

// Public-facing errors must not expose browser exceptions or server diagnostics.
export function responseMessage(value:unknown, fallback:string) {
  if(typeof value!=="string")return fallback;
  const message=value.trim();
  if(!message||message.length>400||/[<>]|SQLSTATE|PDOException|Stack trace|\.php\b|\b(?:TypeError|SyntaxError|Exception|JSON|Warning|Fatal error)\b|Failed to fetch|NetworkError|https?:\/\//i.test(message))return fallback;
  return message;
}

export async function requestPanelEndpoint<T>(url:string, options:RequestInit, csrf="", notify=true):Promise<T>{
  const fallback=options.method==="POST"
    ?"Сервер не подтвердил действие. Проверьте результат перед повтором."
    :"Не удалось загрузить данные. Проверьте подключение и повторите загрузку.";
  let response: Response;
  try {
    response = await fetch(url, {
      ...options, credentials: "same-origin", cache: "no-store",
      headers: { ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }), ...(csrf ? { "X-CSRF-Token": csrf } : {}), ...options.headers },
      signal: options.signal ?? AbortSignal.timeout(20000),
    });
  } catch {
    throw new PanelRequestError(fallback, 0);
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok || !payload?.ok) {
    const csrfExpired = response.status === 419 || (response.status === 403 && payload?.details?.code === "csrf_expired");
    if (notify && typeof window !== "undefined" && (response.status === 401 || csrfExpired)) {
      window.dispatchEvent(new CustomEvent("bypcms-panel-session", { detail: csrfExpired ? 419 : 401 }));
    }
    let message=fallback;
    if(csrfExpired)message="Сессия обновляется. Повторите действие после проверки.";
    else if(response.status===401&&notify)message="Сессия истекла. Войдите снова.";
    else if(response.status===403)message="Для этого действия недостаточно прав. Обратитесь к владельцу сайта.";
    else if(response.status===429)message="Слишком много запросов. Повторите попытку позже.";
    else if(response.status<500)message=responseMessage(payload?.error,fallback);
    throw new PanelRequestError(message,response.status);
  }
  return payload as T;
}
