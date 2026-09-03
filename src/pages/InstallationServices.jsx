import React from 'react'
import InstallationServicesPage from '../components/Servicesdropdown/InstallationServices/InstallationServicesPage'
import InstallationServicesSection from '../components/Servicesdropdown/InstallationServices/InstallationSerivcesSection'
import InstallationServicesnHero from '../components/Servicesdropdown/InstallationServices/InstallationServicesHero'

const InstallationServices = () => {
  return (
    <div>
     <InstallationServicesnHero/>
      <InstallationServicesPage/>
      <InstallationServicesSection/>
    </div>
  )
}

export default InstallationServices
