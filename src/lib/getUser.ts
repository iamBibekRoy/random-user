import axios from "axios";
import { UserDetailsResultType } from "./type";

const getUser = async () => {
	try {
		const { data } = await axios.get<UserDetailsResultType>(
			process.env.NEXT_PUBLIC_RANDOM_USER_API_KEY as string,
		);
		return data.results;
	} catch (error) {
		console.error(error);
	}
};

export default getUser;
