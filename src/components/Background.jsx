function Background() {
  return (
    <>
      <div
        className="fixed top-0 left-0 w-full h-full -z-10"
      >
        <div
          className="
          absolute top-20 left-20
          w-72 h-72
          bg-purple-600
          opacity-20
          blur-[120px]
          rounded-full
          "
        />

        <div
          className="
          absolute bottom-20 right-20
          w-72 h-72
          bg-blue-600
          opacity-20
          blur-[120px]
          rounded-full
          "
        />

        <div
          className="
          absolute top-1/2 left-1/2
          w-72 h-72
          bg-pink-500
          opacity-10
          blur-[120px]
          rounded-full
          "
        />
      </div>
    </>
  );
}

export default Background;