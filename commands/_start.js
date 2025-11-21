/*CMD
  command: /start
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Send Me The Message Boss:*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Api.copyMessage({
  chat_id: chat.chatid, 
    from_chat_id: chat.chatid,
  message_id: request.message.message_id
});
