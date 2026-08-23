package jp.co.muratec.m001.api;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.m001.domain.Message;
import jp.co.muratec.m001.service.MessageService;

@RestController
@RequestMapping("/api/m001/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping
    public List<Message> list() {
        return messageService.getMessages();
    }

    @PostMapping
    public Message add(@RequestBody Message message) {
        return messageService.addMessage(message);
    }
}
