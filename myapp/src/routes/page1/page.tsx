import { Helmet } from '@modern-js/runtime/head';
import React, { useState, Suspense } from 'react';
// @ts-ignore
// import { Button1 } from 'remote/components';


const Index = () => (
  <div className="container-box">
    <Helmet>
      <link
        rel="icon"
        type="image/x-icon"
        href="https://lf3-static.bytednsdoc.com/obj/eden-cn/uhbfnupenuhf/favicon.ico"
      />
    </Helmet>
   <Suspense fallback={<div>Loading...</div>}>
        {/* <Button1 /> */}
      </Suspense>
  </div>
);

export default Index;
