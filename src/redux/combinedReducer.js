import { combineReducers } from "@reduxjs/toolkit";
import { getMilkReducer, postMilkReducer, editMilkReducer, deleteMilkReducer } from "./milk";

const rootReducer = combineReducers({
  getMilk: getMilkReducer,
  postMilk: postMilkReducer,
  editMilk: editMilkReducer,
  deleteMilk: deleteMilkReducer
});

export default rootReducer;
