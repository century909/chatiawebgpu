# Aplicación de Chat con Personajes

Una aplicación web que permite chatear con personajes personalizados usando modelos de IA locales en el navegador.

## Características

- Configura nombre y antecedentes de un personaje
- Selecciona entre 3 modelos de IA de diferentes tamaños
- Chat en tiempo real con el personaje
- Utiliza WebGPU si está disponible, o CPU como respaldo
- Barra de progreso durante la carga del modelo

## Modelos Disponibles

- **Ultra Pequeño**: DistilGPT-2 (~300MB)
- **Mediano**: GPT-2 (~500MB)
- **Más Grande**: Qwen1.5-0.5B-Chat (~1.5GB)

## Cómo Usar

1. Ingresa el nombre del personaje
2. Describe los antecedentes y personalidad
3. Selecciona un modelo
4. Haz clic en "Iniciar Chat"
5. Espera a que se cargue el modelo
6. Comienza a chatear

## Despliegue

Esta aplicación está preparada para ser desplegada en Netlify como sitio estático.

### Despliegue en Netlify

1. Sube los archivos a un repositorio de Git
2. Conecta el repositorio a Netlify
3. Netlify detectará automáticamente la configuración

O simplemente arrastra la carpeta del proyecto a Netlify desde el panel de control.

## Tecnologías

- HTML5, CSS3, JavaScript ES6+
- Transformers.js para modelos de IA
- WebGPU/WebNN para aceleración de hardware