package jp.co.muratec.m001.service;

import java.util.List;

import org.springframework.stereotype.Service;

import jp.co.muratec.m001.domain.Message;
import jp.co.muratec.m001.mapper.MessageMapper;

@Service
public class MessageService {

    private final MessageMapper messageMapper;

    public MessageService(MessageMapper messageMapper) {
        this.messageMapper = messageMapper;
    }

    public List<Message> getMessages() {
        return messageMapper.selectAll();
    }

    public Message addMessage(Message message) {
        messageMapper.insert(message);
        return message;
    }
}
