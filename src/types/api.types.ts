export interface JsonPlaceholderUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export interface JsonPlaceholderPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export type FetchStatus = 'loading' | 'success' | 'empty' | 'error';

export interface UsersState {
  status: FetchStatus;
  data: JsonPlaceholderUser[];
  error: string | null;
}

export interface PostsState {
  status: FetchStatus;
  data: JsonPlaceholderPost[];
  error: string | null;
}
