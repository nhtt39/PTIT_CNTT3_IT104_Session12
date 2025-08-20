import React from "react";

export default function Ex3() {
  const userInfo = {
    name: "Nguyen H Nhật",
    gender: 0,
    dOB: "01/02/2024",
    email: "nhn@gmail.com",
    address: "Hai Ba Trung, Ha Noi",
  };
  return (
    <React.Fragment>
      <h2>Thong tin ca nhan</h2>
      <ul>
        <li> Ho va ten: {userInfo.name}</li>
        <li> Gioi tinh: {userInfo.gender ? "NU" : "NAM"}</li>
        <li> Ngay sinh: {userInfo.dOB}</li>
        <li> Email: {userInfo.email}</li>
        <li> Dia chi: {userInfo.address}</li>
      </ul>
    </React.Fragment>
  );
}