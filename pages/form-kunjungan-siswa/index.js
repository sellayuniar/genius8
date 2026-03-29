"use client";
import RootLayout from "@/app/layout";
import React from "react";
import { useState } from "react";
import { db } from "@/config/firebase";
import { addDoc, collection } from "firebase/firestore";
import moment from "moment";
import "moment/locale/id";

// import Select from "react-select";

// const options = [
//   { value: "7.1", label: "7.1" },
//   { value: "7.2", label: "7.2" },
//   { value: "7.3", label: "7.3" },
//   { value: "7.4", label: "7.4" },
//   { value: "7.5", label: "7.5" },
//   { value: "7.6", label: "7.6" },
//   { value: "7.7", label: "7.7" },
//   { value: "7.8", label: "7.8" },
//   { value: "7.9", label: "7.9" },
//   { value: "7.10", label: "7.10" },
//   { value: "7.11", label: "7.11" },
//   { value: "8.1", label: "8.1" },
//   { value: "8.2", label: "8.2" },
//   { value: "8.3", label: "8.3" },
//   { value: "8.4", label: "8.4" },
//   { value: "8.5", label: "8.5" },
//   { value: "8.6", label: "8.6" },
//   { value: "8.7", label: "8.7" },
//   { value: "8.8", label: "8.8" },
//   { value: "8.9", label: "8.9" },
//   { value: "8.10", label: "8.10" },
//   { value: "8.11", label: "8.11" },
// ];

const formKunjungan = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [formData, setFormData] = useState({
    nama: "",
    kelas: "",
  });

  const initialState = {
    nama: "",
    kelas: "",
  };

  const kunjunganSiswaCollectionRef = collection(db, "kunjungan-siswa");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const now = moment().format("DD/MM/YYYY");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(kunjunganSiswaCollectionRef, {
      nama: formData.nama,
      kelas: formData.kelas,
      tanggal: now,
    });
    console.log("Data dikirim:", formData);
    alert("Form berhasil dikirim!");
    setFormData(initialState);
  };

  return (
    <div className="h-full flex items-center justify-center w-full bg-blue-100 absolute">
      <div className="flex  flex-col bg-white relative w-3/4 md:w-2/4 h-2/4 rounded-2xl p-5 shadow-blue-400 shadow-2xl">
        <h1 className="md:text-4xl font-bold text-xl text-center">
          Form Kunjungan Perpus SMPN 8
        </h1>
        <form className="flex flex-col mx-5" onSubmit={handleSubmit}>
          <div className="mb-5 mt-8 flex flex-col md:flex-row md:items-center">
            <label className="font-semibold mr-5 w-full md:w-1/4">
              Nama Siswa
            </label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              className=" h-8 rounded-lg border-2 px-2 w-full md:w-3/4 focus:border-blue-300 focus:outline-none focus:ring-blue-400"
              required
            />
          </div>

          <div className="mb-5 flex  flex-col md:flex-row items-center">
            <label className="font-semibold mr-5 w-full md:w-1/4">Kelas</label>
            <input
              type="text"
              name="kelas"
              value={formData.kelas}
              onChange={handleChange}
              className=" h-8 rounded-lg border-2 px-2 w-full md:w-3/4 focus:border-blue-300 focus:outline-none focus:ring-blue-400"
              required
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-blue-400 h-10 mt-5 cursor-pointer hover:bg-blue-600 text-white"
          >
            Kirim
          </button>
        </form>
      </div>
    </div>
  );
};

export default formKunjungan;
