export type UserDetailsType = {
	gender: string;
	name: {
		title: string;
		first: string;
		last: string;
	};
	email: string;
	dob: {
		date: string;
		age: number;
	};
	phone: string;
	picture: {
		large: string;
		thumbnail: string;
	};
};

export type UserDetailsResultType = {
	results: UserDetailsType[];
};
