import { HttpHeaders } from '@angular/common/http';
import { HttpHeader } from '../types/httpHeader/http-header';

const HTTP_HEADER: HttpHeader = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json charset=UTF-8',
  }),
  params: {},
  responsteType: '',
};

export default HTTP_HEADER;
