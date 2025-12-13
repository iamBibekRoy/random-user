import { UserDetailsType } from "@/lib/type";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "./shadcnui/card";
import { Separator } from "./shadcnui/separator";

type UserCardPropsType = {
	info: UserDetailsType;
};

const UserCard = ({ info }: UserCardPropsType) => {
	return (
		<div>
			<Card>
				<CardHeader>
					<CardTitle>User Profile</CardTitle>
					<Separator />
				</CardHeader>
				<CardContent className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
					<Image
						src={info.picture.large}
						alt={info.name.first}
						loading="eager"
						height={900}
						width={900}
						className="h-auto w-[250] rounded-2xl sm:w-[300]"
					/>
					<div className="space-y-4 sm:space-y-6">
						<div className="flex items-center gap-2.5 sm:gap-3.5">
							<Image
								src={"/user-icon.png"}
								alt="user-icon"
								height={100}
								width={100}
								className="h-auto w-[35] rounded-full sm:w-[40]"
							/>
							<p className="text-[15px]">
								{info.name.first} {info.name.last}
							</p>
						</div>
						<div className="flex gap-6">
							<div className="flex items-center gap-2.5 sm:gap-3.5">
								<Image
									src={"/gender-icon.jpg"}
									alt="user-icon"
									height={100}
									width={100}
									className="h-auto w-[35] rounded-full sm:w-[40]"
								/>
								<p className="text-[15px]">{info.gender}</p>
							</div>
							<div className="flex items-center gap-2.5 sm:gap-3.5">
								<Image
									src={"/calender-icon.png"}
									alt="user-icon"
									height={100}
									width={100}
									className="h-auto w-[35] rounded-full sm:w-[40]"
								/>
								<p className="text-[15px]">{info.dob.age}</p>
							</div>
						</div>
						<div className="flex items-center gap-2.5 sm:gap-3.5">
							<Image
								src={"/email-icon.png"}
								alt="user-icon"
								height={100}
								width={100}
								className="h-auto w-[35] rounded-full sm:w-[40]"
							/>
							<p className="text-[15px]">{info.email}</p>
						</div>
						<div className="flex items-center gap-2.5 sm:gap-3.5">
							<Image
								src={"/phn-icon.webp"}
								alt="user-icon"
								height={100}
								width={100}
								className="h-auto w-[35] rounded-full sm:w-[40]"
							/>
							<p className="text-[15px]">{info.phone}</p>
						</div>
					</div>
				</CardContent>
				{/* <CardFooter>
					<p>Card Footer</p>
				</CardFooter> */}
			</Card>
		</div>
	);
};

export default UserCard;
