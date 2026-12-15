export interface Modal {
  id: string;
  title: string;
  type?: string;
  text: string;
  body?: string;
  ok_button?: string;
  ok_button_func?: Function;
  cancel_button?: string;
  open?: Function;
  close?: Function;
}
