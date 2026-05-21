import Particles from "react-tsparticles"

function ParticlesBackground() {

  return (

    <Particles

      id="tsparticles"

      options={{

        fullScreen: false,

        background: {
          color: {
            value: "transparent"
          }
        },

        fpsLimit: 60,

        interactivity: {

          events: {

            onHover: {
              enable: true,
              mode: "grab"
            }
          },

          modes: {

            grab: {

              distance: 140,

              links: {
                opacity: 0.5
              }
            }
          }
        },

        particles: {

          number: {
            value: 80
          },

          color: {
            value: "#ffffff"
          },

          opacity: {
            value: 0.4
          },

          size: {
            value: {
              min: 1,
              max: 3
            }
          },

          move: {
            enable: true,
            speed: 0.4
          },

          links: {

            enable: true,

            distance: 150,

            color: "#ffffff",

            opacity: 0.08,

            width: 1
          }
        },

        detectRetina: true
      }}
    />
  )
}

export default ParticlesBackground