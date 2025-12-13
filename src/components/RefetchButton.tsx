"use client";

import { RefreshCcwIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "./shadcnui/button";

const RefetchButton = () => {
	const { refresh } = useRouter();

	return (
		<Button
			onClick={() => refresh()}
			className="cursor-pointer bg-blue-400 text-white hover:bg-blue-500 dark:bg-fuchsia-400 hover:dark:bg-fuchsia-500">
			<RefreshCcwIcon /> Refetch
		</Button>
	);
};

export default RefetchButton;
