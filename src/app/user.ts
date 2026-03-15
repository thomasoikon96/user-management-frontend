// Define the address
export interface Address{
    id?: number; // ? is optional for new addresses. When I create a user, the id doesn't exist yet.
    addressText: string;
    addressType: string; 
}

// Define the user
export interface User {
    id?: number; // ? is optional because new users don't have an ID yet
    name:string;
    surname: string;
    gender: string;
    birthdate: string;

    addresses: Address[]; // Match the List<Address> addresses = new ArrayList<>()
}
