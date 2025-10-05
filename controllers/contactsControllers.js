import * as contactsService from '../services/contactsServices.js';
import HttpError from '../helpers/HttpError.js';

export const getAllContactsController = async (req, res, next) => {
  try {
    let { page, limit, favorite } = req.query;
    let offset;
    if (page && limit) {
      page = parseInt(page);
      limit = parseInt(limit);
      offset = (page - 1) * limit;
    }
    if (favorite !== undefined) favorite = favorite === 'true';

    const contacts = await contactsService.listContacts({ limit, offset, favorite }, req.user.id);
    res.status(200).json(contacts);
  } catch (error) {
    next(error);
  }
};

export const getContactController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await contactsService.getContactById(id, req.user.id);
    if (!contact) throw HttpError(404, 'Not found');

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};

export const deleteContactController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedContact = await contactsService.removeContact(id, req.user.id);
    if (!deletedContact) throw HttpError(404, 'Not found');

    res.status(200).json(deletedContact);
  } catch (error) {
    next(error);
  }
};

export const createContactController = async (req, res, next) => {
  try {
    const newContact = await contactsService.addContact(req.body, req.user.id);
    res.status(201).json(newContact);
  } catch (error) {
    next(error);
  }
};

export const updateContactController = async (req, res, next) => {
  try {
    if (!Object.keys(req.body).length) {
      throw HttpError(400, 'Body must have at least one field');
    }

    const { id } = req.params;

    const updatedContact = await contactsService.updateContact(id, req.body, req.user.id);
    if (!updatedContact) throw HttpError(404, 'Not found');

    res.status(200).json(updatedContact);
  } catch (error) {
    next(error);
  }
};

export const updateContactStatusController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await contactsService.updateContactStatus(id, req.body, req.user.id);
    if (!contact) throw HttpError(404, `Not found`);

    res.status(200).json(contact);
  } catch (error) {
    next(error);
  }
};
