import React from 'react'
import FormButton from '../components/shared/form/FormButton';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContextProvider';

const ProfilePage = () => {
    const {logout} = useContext(AuthContext);
  return (
    <div className='flex items-center justify-center w-full h-screen'>
    <FormButton text={'Logout'} type={'button'} onClickHandler={logout}></FormButton>
    </div>
  )
}

export default ProfilePage