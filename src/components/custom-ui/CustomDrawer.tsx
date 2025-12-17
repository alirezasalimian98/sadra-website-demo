// import {
//   Drawer,
//   DrawerClose,
//   DrawerContent,
//   DrawerFooter,
//   DrawerHeader,
//   DrawerTitle,
//   DrawerTrigger,
// } from "@/components/ui/drawer";
// import { Icon } from "@iconify/react";
// import Image from "next/image";
// import CustomButton from "./CustomButton";

// import CustomCollapse from "./CustomCollapse";
// import { useState } from "react";

// export const CustomDrawer = () => {
//   const [open, setOpen] = useState(false);

//   const handleClose = () => {
//     setOpen(false);
//   };
//   return (
//     <Drawer direction="top">
//       <DrawerTrigger>
//         <Icon
//           icon="material-symbols:menu-rounded"
//           width="24"
//           height="24"
//           className="2xl:hidden xl:hidden cursor-pointer "
//         />
//       </DrawerTrigger>
//       <DrawerContent className="min-h-screen p-3 ">
//         <DrawerHeader>
//           <DrawerTitle className="sr-only">منوی اصلی</DrawerTitle>
//           <DrawerClose className="flex justify-between items-center">
//             <Image
//               alt="sadra-logo"
//               src="/images/hero/Logo-1.svg"
//               width={65}
//               height={44}
//               className="flex justify-self-start"
//             />
//             <Icon
//               icon="material-symbols:close-rounded"
//               width="24"
//               height="24"
//             />
//           </DrawerClose>
//         </DrawerHeader>

//         <CustomCollapse />
//         <DrawerFooter className="">
//           <div className="flex gap-4 px-3 ">
//             <CustomButton
//               variant="secondaryFilled"
//               size="lg"
//               icon={
//                 <Icon icon="hugeicons:arrow-left-02" width="24" height="24" />
//               }
//               className="w-[50%]"
//             >
//               درخواست دمو
//             </CustomButton>
//             <CustomButton variant="outline" size="lg" className="w-[50%]">
//               ورود به صدرا من
//             </CustomButton>
//           </div>
//         </DrawerFooter>
//       </DrawerContent>
//     </Drawer>
//   );
// };
"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Icon } from "@iconify/react";
import Image from "next/image";
import CustomButton from "./CustomButton";
import CustomCollapse from "./CustomCollapse";
import Link from "next/link";

export const CustomDrawer = () => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Drawer direction="top" open={open} onOpenChange={setOpen}>
      <DrawerTrigger>
        <Icon
          icon="material-symbols:menu-rounded"
          width="24"
          height="24"
          className="2xl:hidden xl:hidden cursor-pointer"
        />
      </DrawerTrigger>
      <DrawerContent className="min-h-screen p-3">
        <DrawerHeader>
          <DrawerTitle className="sr-only">منوی اصلی</DrawerTitle>
          <DrawerClose className="flex justify-between items-center">
            <Link
              href={"/"}
              onClick={handleClose} // Close drawer on click
            >
              <Image
                alt="sadra-logo"
                src="/images/hero/Logo-1.svg"
                width={65}
                height={44}
                className="flex justify-self-start"
              />
            </Link>

            <Icon
              icon="material-symbols:close-rounded"
              width="24"
              height="24"
            />
          </DrawerClose>
        </DrawerHeader>

        {/* Pass handleClose to CustomCollapse */}
        <CustomCollapse onNavigate={handleClose} />

        <DrawerFooter className="">
          <div className="flex gap-4 px-3">
            <CustomButton
              variant="secondaryFilled"
              size="lg"
              icon={
                <Icon icon="hugeicons:arrow-left-02" width="24" height="24" />
              }
              className="w-[50%]"
            >
              درخواست دمو
            </CustomButton>
            <CustomButton variant="outline" size="lg" className="w-[50%]">
              ورود به صدرا من
            </CustomButton>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
