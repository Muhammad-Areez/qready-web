"use client";
import React, { useState, useEffect } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import images from "../../../../public/assets/images";
import InputField from "@/app/component/InputField";
import { useRouter } from "next/navigation";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

const goBack = () => {
  window.history.back();
};

const Terms = () => {

  const router = useRouter();

  return (
    <AuthLayout>
      <div className="termsPage">
        <h2 className="loginHeading mb-2 text-center">Terms and Conditions</h2>
        <div className="termsContent">
          <p className="para">No Content Available</p>
          {/* <p className="para">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
            reiciendis sunt eaque aperiam et unde dicta, nobis ut nisi at, harum
            aliquam. Ab repudiandae inventore blanditiis a dolor! Amet officiis
            autem eum esse, eaque, ea accusamus perferendis et quod totam
            delectus saepe illum repellat. Repellendus eum, quod dicta
            temporibus fugit nisi amet non accusamus pariatur dignissimos
            quibusdam tempora expedita repudiandae sed, ipsam ad, voluptate
            veniam aut reiciendis numquam unde totam! Tenetur hic impedit,
            reprehenderit voluptatem totam odio, enim eum sequi recusandae natus
            deserunt, ullam aliquid! Expedita voluptate fugit eligendi sapiente
            quas? Laudantium nihil eum aliquam sed consequuntur ipsa nostrum
            amet id deleniti, vero voluptas doloribus qui harum iure illum
            maxime mollitia soluta doloremque modi repudiandae. Eveniet
            exercitationem mollitia officiis recusandae explicabo nam dolores
            inventore voluptates soluta labore doloribus reprehenderit, illo id.
            Quasi id facilis, soluta cum obcaecati veritatis eum voluptatibus
            unde odit nemo quidem, quae molestiae eius consequatur quisquam
            pariatur architecto rem consequuntur in, hic vel autem expedita. Eos
            distinctio molestiae odio qui dicta praesentium molestias vero,
            explicabo modi ipsa fugiat aperiam blanditiis fuga et quis fugit
            rerum voluptatibus commodi suscipit earum iure. Nihil laboriosam
            voluptate dolores, provident officia aspernatur, sunt saepe corrupti
            illum ab, doloremque explicabo magnam praesentium quos aliquam magni
            impedit quaerat! Ratione et illum accusantium, quos eum est ipsum
            nam natus, modi quam possimus ipsam. Similique ipsam iusto beatae
            sequi libero, cumque quae atque earum perspiciatis, quo nihil
            exercitationem. Ex aspernatur sunt, quos delectus officiis ipsa
            laudantium totam sapiente adipisci odio cumque perspiciatis
            accusamus consectetur facilis nobis. Quis aspernatur adipisci id?
            Qui doloremque iure fugiat, modi minus corrupti alias quos, hic odio
            et illo tempora veniam architecto ipsum commodi earum, nemo
            blanditiis neque voluptatum molestias! Doloremque commodi pariatur
            nemo similique fugiat labore animi numquam, molestias saepe earum
            aspernatur. Deleniti unde tempora ratione, nulla a aliquid omnis
            perferendis eligendi soluta repellendus quaerat minus debitis
            excepturi numquam quae consequuntur nostrum? Molestiae fugit eum
            velit, suscipit sapiente illo non praesentium totam illum, magnam
            nihil nostrum animi sit neque iusto, alias iure. Optio eos rerum
            fuga, mollitia veniam dolor ipsum. Perspiciatis minus earum natus
            ratione fuga, accusamus asperiores culpa dolorem nostrum?
            Exercitationem, amet quis et alias odio veniam quae cum. Nesciunt
            fugiat nulla dicta distinctio labore tempore hic fuga sint, quo
            quaerat magnam, libero asperiores, quisquam incidunt accusamus
            perspiciatis eum! Magnam magni dolores vitae minus ullam, sed
            tempora. Cupiditate a iste, sed enim itaque perferendis
            exercitationem illo dignissimos, veritatis dicta ad rerum numquam
            quo quisquam asperiores error nemo praesentium saepe voluptatem quas
            facilis rem voluptates iure. Totam placeat fuga nesciunt
            reprehenderit quod quidem sed eius sint? Impedit fuga quae eligendi
            quasi perferendis? Sint fugiat eum ipsam aliquam laudantium vero
            temporibus provident harum delectus dignissimos. Commodi labore
            dicta quae soluta amet temporibus nulla maiores necessitatibus
            eaque, sit incidunt suscipit est dolores expedita quod. Nihil autem
            non magni placeat molestiae quia qui. Dolore vitae, sunt laudantium
            inventore fuga similique distinctio at delectus cumque accusantium
            voluptates nulla nam eum dignissimos, ratione deleniti pariatur nisi
            molestiae perferendis numquam fugit illum. Minus quod commodi
            inventore dolorum?
          </p> */}
        </div>
      </div>
    </AuthLayout>
  );
};

export default Terms;
