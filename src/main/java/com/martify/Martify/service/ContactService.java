package com.martify.Martify.service;

import com.martify.Martify.entity.Contact;
import java.util.List;

public interface ContactService {
    Contact saveContact(Contact contact);
    List<Contact> getAllContacts();
}