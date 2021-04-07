import { HttpHeaders } from '@angular/common/http';
import { HttpHeader } from '../types/httpHeader/http-header';

const HTTP_HEADER: HttpHeader = {
  headers: new HttpHeaders({
    'Content-Type': 'application.json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, PUT, DELETE, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Origin, Content-Type, Content-Length, Accept-Encoding, Authorization, X-Requested-With',
  }),
};

export default HTTP_HEADER;
