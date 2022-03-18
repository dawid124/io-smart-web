export default class AppResponse<T> {
  msg: string;
  guid: string;
  content: T;

  constructor(msg: string, guid: string, content: T) {
    this.msg = msg;
    this.guid = guid;
    this.content = content;
  }
}
