// User model class for client-side data representation
export class User {
  public id: number;
  public name: string;
  public email: string;
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor(data: UserData) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.createdAt = data.createdAt ? new Date(data.createdAt) : undefined;
    this.updatedAt = data.updatedAt ? new Date(data.updatedAt) : undefined;
  }

  // Static factory method to create a User from API response
  static fromJson(json: any): User {
    return new User({
      id: json.id,
      name: json.name,
      email: json.email,
      createdAt: json.createdAt,
      updatedAt: json.updatedAt
    });
  }

  // Convert multiple JSON objects to User instances
  static fromJsonArray(jsonArray: any[]): User[] {
    return jsonArray.map(json => User.fromJson(json));
  }

  // Convert to JSON for API requests
  toJson(): object {
    return {
      id: this.id,
      name: this.name,
      email: this.email
    };
  }

  // Create a copy of the user with updated properties
  update(data: Partial<UserData>): User {
    return new User({
      id: this.id,
      name: data.name ?? this.name,
      email: data.email ?? this.email,
      createdAt: this.createdAt?.toISOString(),
      updatedAt: this.updatedAt?.toISOString()
    });
  }

  // Validate user data
  validate(): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (!this.name || this.name.trim() === '') {
      errors.push('Name is required');
    }
    
    if (!this.email || this.email.trim() === '') {
      errors.push('Email is required');
    } else if (!this.isValidEmail(this.email)) {
      errors.push('Email format is invalid');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Helper method to validate email format
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// Interface for User data
export interface UserData {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

// Interface for creating a new user (without id)
export interface CreateUserData {
  name: string;
  email: string;
}