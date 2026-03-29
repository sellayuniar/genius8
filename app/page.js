"use client";
import Image from "next/image";
import { db } from "../config/firebase";
import { collection, onSnapshot, query } from "firebase/firestore";
import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import moment from "moment";
import "moment/locale/id";

export default function Home() {
  const [daftarKunjunganSiswa, setDaftarKunjunganSiswa] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "kunjungan-siswa"));
    onSnapshot(q, (snapshot) => {
      setDaftarKunjunganSiswa(
        snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
      );
    });
  }, []);

  console.log(daftarKunjunganSiswa);

  const customStyles = {
    table: {
      style: {
        // padding: pending && "50px 0",
        // height: pending && "100px",
      },
    },
    progress: {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },
    },
    tableWrapper: {
      style: {
        display: "table",
        borderRadius: "100px",
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      },
    },
    rows: {
      style: {
        minHeight: "60px", //, override the row height
        "&:hover:enabled": {
          backgroundColor: "#D9D9D9",
        },
      },
    },
    headCells: {
      style: {
        paddingLeft: "8px", // override the cell padding for head cells
        paddingRight: "8px",
        fontWeight: "bold",
        fontSize: "16px",
        borderBottom: "3px solid #D9D9D9",
      },
    },
    cells: {
      style: {
        paddingLeft: "8px", // override the cell padding for data cells
        paddingRight: "8px",
        fontSize: "16px",
        borderBottom: "1px solid #ccc",

        "&:hover:enabled": {
          backgroundColor: "#D9D9D9",
        },
      },
    },
  };

  const columnsDaftarKunjunganSiswa = [
    {
      name: "No.",
      selector: (row, idx) => idx + 1,
      width: "50px",
      center: true,
    },
    {
      name: "Tanggal",
      selector: (row) => row.tanggal,
      width: "150px",
      center: true,
    },
    {
      name: "Nama",
      selector: (row) => row.nama,
      sortable: true,
      minWidth: "150px",
    },
    {
      name: "Kelas",
      selector: (row) => row.kelas,
      sortable: true,
      minWidth: "200px",
    },
  ];

  return (
    <div className="w-full h-full bg-blue-100 ">
      <h1 className="text-center text-2xl mt-10 font-bold">
        Selamat datang di Website Perpus SMP Negeri 8
      </h1>

      <div className="w-full p-10">
        <h2 className="text-xl font-bold"> Daftar Kunjungan Siswa</h2>
        <div className="flex">
          <div className="w-2/4"></div>
          <DataTable
            columns={columnsDaftarKunjunganSiswa}
            data={daftarKunjunganSiswa}
            className="w-full rounded-xl bg-white text-left shadow-lg"
            customStyles={customStyles}
          />
        </div>
      </div>
    </div>
  );
}
