import React, { useState } from 'react';
import Signin from './signin';
import './home.css';

export default function Home() {
  const [showUserInput, setShowUserInput] = useState(false);

  const handleAnalyzeClick = () => {
    setShowUserInput(true);
  };

  const handleClosePopup = () => {
    setShowUserInput(false);
  };

  return (
    <>
    <Signin />
      </>
  );
}
