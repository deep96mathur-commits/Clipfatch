import 'react';

declare module 'react' {
  interface FormHTMLAttributes<T> extends HTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | string;
    'data-toolname'?: string;
    'data-tooldescription'?: string;
  }

  interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
    toolparam?: string;
    toolparamdescription?: string;
    'toolparam-description'?: string;
    'toolparam-type'?: string;
    'data-toolparam'?: string;
  }
}
