"use client";

import FormPendaftaranTransmigran from "@/app/(root)/pendaftaran/components/FormPendaftaranTransmigran";
import HakWargaTransmigran from "@/app/(root)/pendaftaran/components/HakWargaTransmigran";
import { useState } from "react";

export default function PendaftaranTransmigran() {
  const [step, setStep] = useState(1);

  // Go to next or previous step
  const nextStep = () => setStep((prevStep) => prevStep + 1);
  const prevStep = () => setStep((prevStep) => prevStep - 1);

  // Step content
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return <FormPendaftaranTransmigran nextStep={nextStep} />;
      case 2:
        return <HakWargaTransmigran nextStep={nextStep} prevStep={prevStep} />;
      case 3:
        return <></>;
      default:
        return <div>Step not found</div>;
    }
  };

  return <div className="py-5 px-5 bg-white">{renderStepContent()}</div>;
}
