Backend 
Ajuste la configuracion de typescript para evitar el aviso de obsolencia de moduleResolution: node

Ingrese a la carpetea de backend y ejecute el gestor de paquetes de Node.js: pnpm install

Como la aplicación usa prisma como ORM para la base de datos, fue necesario copiar los archivos internos del cliente que nos exige la libreia: pnpm prisma generate

Ahora transpile el codigo de typeScript a JavaScripts para que node pudiera ejecutarlo: pnpm build

Finalamente, ejecute el script de producción para levantar el servidor node: pnpm start

Frontend

Primero para evitar conflictos de compatibilidad de sintaxis con las herramientas internas de Angular y las versiones recientes de Node.js realice la instalación de los paquetes utilizando una estructura plana: 
pnpm install --no -frozen-lockfile--shameRully-heist

Debido a las politicas de seguridad de pnpm, tuve que autorizar la compilacion de paquetes nativos indispensables para el motor de desarrollo: 
pnpm approve -builds

Una vez que resolvi  las dependencias y los permisos arranque el servidor local de angular.
pnpm start

Luego con ayuda de la ia Gemini y Claude cambie el css y arregle el asunto para logarar que categoria y movimiento pudiera ser visible en el servidor.