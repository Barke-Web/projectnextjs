"use client";
import { useState } from "react";
import Link from "next/link";

<Link href="login" className="text-[#493628] hover:underline">
               ADD USER
            </Link>
export default function userTable(){
    const [users, setUsers]= useState ([
        {id: 1,name: "Jane Doe",age: 24,email: "JaneDoe@gmail.com",contact: "0791919191"},
        {id: 2,name: "John Cena",age: 29,email: "JohnCena@gmail.com",contact: "0764644646"},
        {id: 3,name: "Joe Jonas",age: 21,email: "JoeJonas@gmail.com",contact: "0712123321"}
    ]);

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl text-center font-bold mb-4 bg-[#FFCCEA]">USERS</h1>
      <table className="min-w-full border border-[#BFECFF]">
        <thead className="bg-[#CDC1FF]">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Age</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Contact</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="text-center">
              <td className="border px-4 py-2">{user.id}</td>
              <td className="border px-4 py-2">{user.name}</td>
              <td className="border px-4 py-2">{user.age}</td>
              <td className="border px-4 py-2">{user.email}</td>
              <td className="border px-4 py-2">{user.contact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
