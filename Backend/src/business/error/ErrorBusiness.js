const errorRepository = require('../../repositories/error/ErrorRepository');

class ErrorBusiness {
  async save(errorData) {
    return await errorRepository.save(errorData);
  }

  async getAll() {
    return await errorRepository.getAll();
  }
}

module.exports = new ErrorBusiness();
