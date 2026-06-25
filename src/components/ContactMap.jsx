import MapImgPin from "../assets/images/MapImgPin.png"

const ContactMap = () => {
  return (
     <section  id="contact" className="contact-map relative h-[400px] w-full">
      {/* Google Map */}
      <iframe
        title="Cat Energy Location"
        src="https://maps.google.com/maps?q=59.9386,30.3231&z=15&output=embed"
        className=" absolute inset-0 w-full h-full border-0"
        loading="lazy"
      />
      {/* Contact Card */}
      <div
        className="map-content
          absolute
          left-[80px]
          top-1/2
          -translate-y-1/2
          bg-white
          w-[565px]
          h-[200px]
          px-16
          flex
          items-center
          justify-between
          z-20
        "
      >
        <h3 className="contentmap-heading font-oswald text-[23px] leading-[1.3] uppercase">
         приглашаем 
          <br />
          к сотрудничеству
          <br />
          дилеров!
        </h3>

        <div className="rightside-contentmap text-[14px] text-[#444] leading-5">
          <p >ул. Большая <br /> Конюшенная, д. 19/8</p>
          <p className="Санкт-Петербург mt-4">Санкт-Петербург</p>
        </div>
      </div>

      {/* Logo Marker */}
      <img
        src={MapImgPin}
        alt="Marker"
        className="map-marker
          absolute
          left-[67%]
          top-[145px]
          w-[110px]
          z-30
        "
      />
    </section>
  )
}

export default ContactMap