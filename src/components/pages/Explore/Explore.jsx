import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMilk } from "../../../redux/milk";
import MilkTable from "./MilkTable";

const Explore = React.memo(() => {
  const dispatch = useDispatch();
  // const milkData = useSelector((state) => state.getMilk?.data);
  const totalMilk = useSelector((state) => state.getMilk?.totalMilk);
  const totalPrice = useSelector((state) => state.getMilk?.totalPrice);
  const loading = useSelector((state) => state.getMilk.loading);


  return (
    <>
      <MilkTable
        // data={milkData}
        // onDelete={refresh}
        totalMilk={totalMilk}
        totalPrice={totalPrice}
        loading={loading}
      />
    </>
  );
});

export default Explore;
