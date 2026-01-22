import { configureStore } from "@reduxjs/toolkit";
import plotsReducer from './slice/plotSlice';
import employeReducer from "./slice/EmployeSlice"
import authReducer from "./slice/Auth";
import farmsReducer from "./slice/farmSlice"
import inventorysReducer from "./slice/inventorySlice"
import vendorReducer from "./slice/vendorSlice"
import overviewSlice from "./slice/overviewSlice";
import attendentSlice from "./slice/attendenceSlice"
import tasksReducer from './slice/taskSlice'
import financeReducer from "./slice/Finance"
import stateReducer from "./slice/StateSlice"
import countryReducer from  "./slice/CountrySlice"
import cityReducer from "./slice/CitySlice"
import cropReducer from "./slice/CropSlice"
import roleReducer from "./slice/RoleSlice"
import rolePermissionReducer from "./slice/rolePermissionSlice"
import permissionsReducer from "./slice/adminPermissionSlice"
import projectReducer from "./slice/projectSlice"
import userReducer from "./slice/userSlice"
import farmAssignReducer from "./slice/farmAssignSlice"
import plotAssignReducer from "./slice/plotAssignSlice"

const store = configureStore({
    reducer:{
        plot: plotsReducer,
        farms: farmsReducer,
        inventory: inventorysReducer,
        vendor: vendorReducer,
        employe:employeReducer,
        auth:authReducer,
        attendance: attendentSlice,
        overview:overviewSlice,
        tasks:tasksReducer,
        finance: financeReducer,
        state: stateReducer, 
        country:countryReducer,
        city: cityReducer,
        crop: cropReducer,
        role: roleReducer,
        rolePermission: rolePermissionReducer,
        permissions: permissionsReducer,
        project: projectReducer,
        user: userReducer,
        farmAssign: farmAssignReducer,
        plotAssign: plotAssignReducer
    }
})

export default store;