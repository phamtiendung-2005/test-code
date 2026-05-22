/**
 * ApiClient - Handles HTTP requests to Spring Boot API
 */
class ApiClient {
  constructor(baseUrl = "http://localhost:8080/api") {
    this.baseUrl = baseUrl;
  }

  /**
   * GET request
   */
  async get(endpoint) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      return this.handleResponse(response);
    } catch (error) {
      console.error("GET Error:", error);
      throw error;
    }
  }

  /**
   * POST request
   */
  async post(endpoint, data) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      return this.handleResponse(response);
    } catch (error) {
      console.error("POST Error:", error);
      throw error;
    }
  }

  /**
   * PUT request
   */
  async put(endpoint, data) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      return this.handleResponse(response);
    } catch (error) {
      console.error("PUT Error:", error);
      throw error;
    }
  }

  /**
   * DELETE request
   */
  async delete(endpoint) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });
      return this.handleResponse(response);
    } catch (error) {
      console.error("DELETE Error:", error);
      throw error;
    }
  }

  /**
   * Handle API response
   */
  async handleResponse(response) {
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Not Found");
      } else if (response.status === 400) {
        throw new Error("Bad Request");
      } else if (response.status === 500) {
        throw new Error("Server Error");
      }
      throw new Error(`HTTP Error: ${response.status}`);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  }
}

/**
 * BookingApiService - Booking API operations
 */
class BookingApiService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  /**
   * Get all bookings
   */
  async getAllBookings() {
    return await this.apiClient.get("/bookings");
  }

  /**
   * Get booking by ID
   */
  async getBookingById(id) {
    return await this.apiClient.get(`/bookings/${id}`);
  }

  /**
   * Create new booking
   */
  async createBooking(bookingData) {
    return await this.apiClient.post("/bookings", bookingData);
  }

  /**
   * Update booking
   */
  async updateBooking(id, bookingData) {
    return await this.apiClient.put(`/bookings/${id}`, bookingData);
  }

  /**
   * Delete booking
   */
  async deleteBooking(id) {
    return await this.apiClient.delete(`/bookings/${id}`);
  }

  /**
   * Delete all bookings
   */
  async deleteAllBookings() {
    return await this.apiClient.delete("/bookings");
  }
}
