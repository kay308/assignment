import Typography from "@mui/material/Typography";
import { useParams } from "react-router";

const Page = () => {
	const params = useParams();
	return (
		<div>
			<Typography variant="h1">This is page {params.pageId}</Typography>
		</div>
	);
};

export default Page;