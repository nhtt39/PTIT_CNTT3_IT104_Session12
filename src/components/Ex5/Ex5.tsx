export default function Ex5() {
  const user = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  const formatName = (user: {
    firstName: string;
    lastName: string;
  }): string => {
    return user.firstName + " " + user.lastName;
  };
  return <div>Ho va ten: {formatName(user)}</div>;
}