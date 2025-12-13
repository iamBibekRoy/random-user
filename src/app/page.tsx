import UserCard from "@/components/UserCard";
import getUser from "@/lib/getUser";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Nextjs Starter Frontend",
	description: "Production grade Next.js starter template",
};

const page = async () => {
	const userData = await getUser();

	// if (userData == undefined) {
	// 	return <>No data</>;
	// }

	return (
		<section className="grid h-[88dvh] place-items-center">
			{userData?.map((user) => {
				return (
					<UserCard
						key={user.phone}
						info={user}
					/>
				);
			})}
		</section>
	);
};

export default page;
