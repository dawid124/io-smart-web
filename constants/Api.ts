const DEV_MODE = process.env.NODE_ENV === 'development';

export const API = {
  // baseUrl: () => "https://63a7-5-173-166-15.ngrok-free.app/back/io-engine",
  // baseUrl: () => "http://" + document.location.host + ':8080/io-engine',
  baseUrl: () => `${window.location.protocol}//${window.location.host}/io-engine`,
  // baseUrl: () => 'http://pi-master:8080/io-engine',
  baseHeaders: {
    'content-type': 'application/json;charset=UTF-8',
    'Access-Control-Allow-Origin': '*',
    'ngrok-skip-browser-warning': '1',
  },

  apiPath: 'api',

  ioActions: 'actions',

  zone: 'zone',
  zones: 'zones',
  structure: 'structure',
  rightSliderStructure: 'right-slider-structure',
  variable: 'var',
  temperature: 'temperature',
  temperatureScene: 'temperature-scene',
  fetchLogs: 'logs/fetch',

  blinds: 'blinds',
  sensorLock: 'sensor-lock',

  sound: 'sound',
  soundPreset: 'sound/preset',
  soundDefinition: 'sound/definition',
  soundDefinitionAllColor: 'sound/definition/all-color',

  macros: 'macros',

  version: 'v1',

  apiPrefix: 'rest',
};

/**
 * post
 * Function used to make valid post request with base headers based on body object passed by user
 * @property body {object} - request body object
 * @return {RequestInit}
 * @category API
 */
export const post = (body: object | undefined): RequestInit => {
  return {
    method: 'post',
    headers: API.baseHeaders,
    body: JSON.stringify(body),
  };
};
export const postWithFormData = (body: FormData): RequestInit => {
  return {
    method: 'post',
    body: body,
  };
};

/**
 * delete
 * Function used to make valid delete request with base headers
 * @return {RequestInit}
 * @category API
 */
export const delete_ = _baseNoBodyRequest('delete');

/**
 * get
 * Function used to make valid get request with base headers
 * @return {RequestInit}
 * @category API
 */
export const get = _baseNoBodyRequest('get');

function _baseNoBodyRequest(method: string) {
  return (options?: any): RequestInit => {
    return Object.assign(
      {
        method: method,
        headers: API.baseHeaders,
      },
      options,
    );
  };
}

export class RestErrorContainer extends Error {
  customMessage?: string;
  errorGuid?: string;

  constructor(error: string, errorGuid?: string, customMessage?: string) {
    super(error);
    this.errorGuid = errorGuid;
    this.customMessage = customMessage;

    Object.setPrototypeOf(this, RestErrorContainer.prototype);
  }
}

export const handleError = async (response: Response) => {
  if (!response.ok) {
    const { guid } = (await response.json());
    throw new RestErrorContainer('Server side error', guid);
  }
  return response;
};
