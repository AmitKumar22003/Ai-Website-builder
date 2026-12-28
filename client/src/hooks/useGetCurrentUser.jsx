import { useEffect } from "react";
import axios from "axios";
import { serverUrl } from "../config/api";
import { setUserData } from "../redux/userSlice";
import { useDispatch } from "react-redux";

function useGetCurrentUser() {
  const dispatch = useDispatch();

  useEffect(() => {
    const getCurrentUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/me`, {
          withCredentials: true,
        });
        if (result.data && result.data._id) {
          dispatch(setUserData(result.data));
        }
      } catch (error) {
        console.log(error);
      }
    };
    getCurrentUser();
  }, [dispatch]);
}

export default useGetCurrentUser;
