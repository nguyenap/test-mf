import { Helmet } from '@modern-js/runtime/head';
import './index.css';
import React, { useState, Suspense } from 'react';
// @ts-ignore
// import { Button, Button1 } from 'remote/components';
import { LazyComponent } from '@/remotes/ui';
// @ts-ignore
// import { Text } from 'remote2/components';



const Index = () =>{
  console.log("Button",LazyComponent);
  console.log("Text",Text);
  return (
  <div className="container-box">
    <Helmet>
      <link
        rel="icon"
        type="image/x-icon"
        href="https://lf3-static.bytednsdoc.com/obj/eden-cn/uhbfnupenuhf/favicon.ico"
      />
    </Helmet>
    <div>
      loading button
    </div>
   <Suspense fallback={<div>Loading...</div>}>
   {/* <Button /> */}
   {/* <Text /> */}
   {LazyComponent && <LazyComponent />}
      </Suspense>
  </div>
)};

export default Index;
