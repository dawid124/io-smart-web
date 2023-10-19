import {API, post} from "../constants/Api";
import {EventLog, EventLogResponse, LogSearch} from "./EventLog";

export const fetchLogs = async (search: LogSearch) => {
    const {baseUrl, apiPath, fetchLogs} = API;
    const URL = `${baseUrl()}/${apiPath}/${fetchLogs}`;
    const response = await fetch(URL, post(search))
    return response.json();
}