import React from "react";
import run from "../assets/run.png";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import Swal from "sweetalert2";

export default function ShowAllMyRun() {
  const [myrun, setMyrun] = useState([]);

  useEffect(() => {
    try {
      // โค้ดที่จะให้ทำงานเมื่อมี Effect เกิดขึ้นกับ Component
      // ดึงข้อมูลการกินทั้งหมดจาก Supabase โดยสร้างเป็นฟังก์ชัน
      const fetchMyrun = async () => {
        // ดึงจาก Supabase
        const { data, error } = await supabase
          .from("saranyaporn_tb")
          .select("*")
          .order("created_at", { ascending: true });
        // ดึงแล้วตรวจสอบ error
        if (error) {
          alert("เกิดข้อผิดพลาดในการดึงข้อมูลการวิ่ง กรุณาลองใหม่อีกครั้ง");
          console.log("Fetch error : ", error);
        } else {
          // เอาค่าที่ดึงมาไปเก็บไว้ที่ State : myrun
          setMyrun(data);
        }
      };
      // เรียกใช้ฟังก์ชันดึงข้อมูล
      fetchMyrun();
    } catch (ex) {
      alert("เกิดข้อผิดพลาดในการดึงข้อมูลการกิน กรุณาลองใหม่อีกครั้ง");
      console.log("Fetch error : ", ex);
    }
  }, []);

  const handleDeleteClick = async (id, run_image_url) => {
    // แสดงข้อความยืนยันการลบ
    const result = await Swal.fire({
      icon: "question",
      iconColor: "#E81A07",
      title: "คุณต้องการลบข้อมูลการวิ่งนี้หรือไม่ ?",
      showConfirmButton: true,
      confirmButtonText: "ตกลง",
      confirmButtonColor: "orange",
      showCancelButton: true,
      cancelButtonText: "ยกเลิก",
      cancelButtonColor: "gray",
    });
    //ตรวจสอบ result ว่าผู้ใช้เลือกตอบตกลงหรือยกเลิก
    if (result) {
      //ลบรูปออกจาก storage บน supabase ถ้ามี
      if (run_image_url != "") {
        //ตัดเอาแค่ชื่อรูป
        const image_name = run_image_url.split("/").pop();

        const { error } = await supabase.storage
          .from("saranyaporn_bk")
          .remove([image_name]);
        if (error) {
          alert("เกิดข้อผิดพลาดในการลบรูป กรุณาลองใหม่อีกครั้ง");
          return;
        }
      }
      //ลบข้อมูลออกจาก table บน supabase
      const { error } = await supabase
        .from("saranyaporn_tb")
        .delete()
        .eq("id", id);

      if (error) {
        alert("เกิดข้อผิดพลาดในการลบข้อมูลการกิน กรุณาลองใหม่อีกครั้ง");
        return;
      }
      alert("ลบข้อมูลการกินเรียบร้อยแล้ว");

      //ลบข้อมูลออกจาก UI
      setMyrun(myrun.filter((myrun) => myrun.id !== id)); //เร็วกว่า
      //หรือ window.location.reload(); ดึงมาใหม่
    }
  };

  return (
    <div className="w-10/12 mx-auto border border-gray-300 p-6 shadow-md mt-20 rounded-lg">
      <img src={run} alt="กินกัน" className="block mx-auto w-30 mt-5" />
      <h1 className="text-xl font-bold text-center text-black mb-10">
        RUNNING
      </h1>

      <h1 className="font-bold text-3xl text-center mt-15 mb-15">
        การวิ่งของฉัน
      </h1>

      <table className="w-full border border-gray-700 text-sm">
        <thead>
          <tr className="bg-gray-300">
            <th className=" border-gray-700 p-2">No.</th>
            <th className=" border-gray-700 p-2">วันที่วิ่ง</th>
            <th className=" border-gray-700 p-2">รูปที่วิ่ง</th>
            <th className=" border-gray-700 p-2">ระยะทางในการวิ่ง</th>
            <th className=" border-gray-700 p-2">สถานที่วิ่ง</th>
            <th className=" border-gray-700 p-2"></th>
          </tr>
        </thead>
        <tbody>
          {myrun.map((item, index) => (
            <tr key={item.id} className="border-b border-gray-300">
              <td className="p-4 text-center">{index + 1}</td>

              <td className="p-4 text-center">{item.run_date}</td>

              <td className="p-4 text-center">
                {item.run_image_url ? (
                  <img
                    src={item.run_image_url}
                    alt="รูปวิ่ง"
                    className="w-20 mx-auto rounded"
                  />
                ) : (
                  "-"
                )}
              </td>

              <td className="p-4 text-center">{item.run_distance}</td>

              <td className="p-4 text-center">{item.run_place}</td>

              <td className="p-4 text-center">
                <Link
                  to={`/update-myrun/${item.id}`}
                  className="text-blue-600 underline mx-2 cursor-pointer"
                >
                  แก้ไข
                </Link>
                <button
                  onClick={() => handleDeleteClick(item.id, item.run_image_url)}
                  className="text-red-500 underline mx-2 cursor-pointer"
                >
                  ลบ
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="my-8 flex justify-end">
          <Link
            to="/create-myrun"
            className="bg-blue-700 p-3 rounded text-white
              hover:bg-blue-800 w-full text-center"
          >
            เพิ่มข้อมูลการวิ่งของฉัน
          </Link>
        </div>
    </div>
  );
}
