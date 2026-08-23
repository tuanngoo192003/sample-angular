package jp.co.muratec.m001.mapper;

import java.util.List;

import jp.co.muratec.m001.domain.Message;

public interface MessageMapper {

    List<Message> selectAll();

    void insert(Message message);
}
