  import React from "react";
  import { Link, useParams } from "react-router-dom";
  import { useState } from "react";
  import Swal from "sweetalert2";
  import { supabase } from "./../lib/supabaseClient";
  import run from "../assets/run.png";
  import { MdOutlineCloudUpload } from "react-icons/md";

  export default function AddMyrun() {
    const { id } = useParams();
    
    //สร้าง State เพื่อจัดการกับข้อมูลต่าง ๆ บน component
    const [run_date, setRun_date] = useState("");
    const [run_distance, setRun_distance] = useState("");
    const [run_place, setRun_place] = useState("");
    const [runFile, setRunFile] = useState(null);
    const [runName, setrunName] = useState("");

    //สร้าง function เลือกรูป / แสดงรูป
    const handleSelectImageAndPreview = (e) => {
      const file = e.target.files[0];
      if (file) {
        setRunFile(file);
        setrunName(URL.createObjectURL(file));
      }
    };

    //สร้างฟังก์ชัน warningAlert
    const warningAlert = (msg) => {
      Swal.fire({
        icon: "warning",
        iconColor: "#E81A07",
        title: msg,
        showConfirmButton: true,
        confirmButtonText: "ตกลง",
        confirmButtonColor: "orange",
      });
    };

    //สร้างฟังก์ชัน successAlert
    const successAlert = (msg) => {
      Swal.fire({
        icon: "success",
        iconColor: "green",
        title: msg,
        showConfirmButton: true,
        confirmButtonText: "ตกลง",
        confirmButtonColor: "orange",
      }).then(() => {
        window.location.href = "/show-all-myrun";
      });
    };

    //สร้างฟังก์ชั่นบันทึกข้อมูลและอัปโหลดร฿ปไปที่ supabase
    const handleSaveUpdateClick = async (e) => {
      e.preventDefault();
      //Validate UI
      if (run_date.trim().length === 0) {
        warningAlert("กรุณากรอกวันที่วิ่ง");
        return;
      } else if (run_place.trim().length === 0) {
        warningAlert("กรุณากรอกวิ่งที่ไหน");
        return;
      } else if (run_distance === "") {
        warningAlert("กรุณากรอกระยะทางที่วิ่ง");
        return;
      }

      //อัปโหลดรูปไปที่ storage ของ supabase
      // และ GET URL ของรูปที่ storage ของ Supabase มาเก็บในตัวแปร
      let run_image_url = ""; //เก็บ URL ของรูปที่อัปโหลดบน Supabase

      if (runFile) {
        //ตรวจสอบก่อนว่าได้เลือกรูปหรือไม่
        //เปลี่ยนชื่อไฟล์
        const newFileName = Date.now() + "-" + runFile.name;
        //อัปโหลดไฟล์ไปที่ storage
        const { error } = await supabase.storage
          .from("saranyaporn_bk")
          .upload(newFileName, runFile);

        if (error) {
          warningAlert("เกิดข้อผิดพลาดในการอัปโหลดรูป กรุณาลองใหม่อีกครั้ง");
          return;
        }
        //กรณีอัปโหลดสำเร็จ ต้องไป Get URL ของรูปที่ Storage ของ Supabase มาเก็บในตัวแปร
        const { data } = supabase.storage
          .from("saranyaporn_bk")
          .getPublicUrl(newFileName);

        run_image_url = data.publicUrl;
      }

      //บันทึกข้อมูลไปที่ table บน Supabase
      const { error } = await supabase
        .from("saranyaporn_tb")
        .update({
          run_date: run_date,
          run_distance: run_distance,
          run_image_url: run_image_url,
          run_place: run_place,
        })
        .eq("id", id);
      if (error) {
        warningAlert("เกิดข้อผิดพลาดในการแก้ไขข้อมูล กรุณาลองใหม่อีกครั้ง");
        return;
      }

      successAlert("บันทึกแก้ไขการวิ่งเรียบร้อยแล้ว");
    };

    return (
      <div>
        <div className="w-10/12 mx-auto border border-gray-300 p-6 shadow-md mt-20 rounded-lg">
          <img src={run} alt="วิ่ง" className="block mx-auto w-30 mt-5" />
          <h1 className="text-xl font-bold text-center text-black mb-10">
            RUNNING
          </h1>

          <h1 className="font-bold text-3xl text-center mt-15">แก้ไขข้อมูลการวิ่งของฉัน</h1>

          <form onSubmit={handleSaveUpdateClick}>
            <div>
              <label>ป้อนวันที่วิ่ง</label>
              <input
                value={run_date}
                onChange={(e) => setRun_date(e.target.value)}
                placeholder="ป้อนวันที่วิ่ง"
                type="text"
                className="border border-gray-400 w-full p-2 mt-2 rounded"
              />
            </div>

            <div className="mt-3">
              <label>ระยะทางที่วิ่ง</label>
              <input
                value={run_distance}
                onChange={(e) => setRun_distance(e.target.value)}
                placeholder="ระยะทางที่วิ่ง"
                type="number"
                className="border border-gray-400 w-full p-2 mt-2 rounded"
              />
            </div>

            <div className="mt-3">
              <label>สถานที่วิ่ง</label>
              <input
                value={run_place}
                onChange={(e) => setRun_place(e.target.value)}
                placeholder="สถานที่วิ่ง"
                type="text"
                className="border border-gray-400 w-full p-2 mt-2 rounded"
              />
            </div>

            <div className="mt-3">
              <input
                onChange={handleSelectImageAndPreview}
                type="file"
                className="hidden"
                id="selectImage"
                accept="image/*"
              />

              <div className="mt-3">
                {runName && <img src={runName} alt="Preview" className="w-30 mx-auto mt-5 border border-gray-100 rounded-2xl shadow-xl" />}
              </div>
              <label
                htmlFor="selectImage"
                className="py-4 px-6 bg-green-500 hover:bg-green-900 cursor-pointer
                                                    text-white rounded block w-60 text-center
                                                    mx-auto mt-5"
              >
                <MdOutlineCloudUpload className="inline size-5"/> SELECT FILE UPLOAD
              </label>
              
            </div>
            <div className="mt-4">
              <button className="w-[600px] bg-blue-500 hover:bg-blue-900 cursor-pointer p-2 text-white rounded mx-auto block">
                บันทึกการวิ่ง
              </button>
            </div>
          </form>

          <div className="mt-4 text-center">
            <Link
              to="/show-all-myrun"
              className="w-full hover:text-red-600 cursor-pointer p-2 text-black rounded"
            >
              กลับไปหน้าแสดงข้อมูลการวิ่ง
            </Link>
          </div>
        </div>
      </div>
    );
  }
