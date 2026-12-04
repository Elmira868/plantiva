import { connection } from "next/server";

const CurrentYear = async () => {
  await connection();
  return <span>{new Date().getFullYear()}</span>;
};

export default CurrentYear;
