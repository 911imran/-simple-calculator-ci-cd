
# Use Nginx web server
FROM nginx:alpine

# Copy HTML file
COPY index.html /usr/share/nginx/html/

# Copy CSS file
COPY style.css /usr/share/nginx/html/

# Copy JavaScript file
COPY script.js /usr/share/nginx/html/

# Application runs on port 80
EXPOSE 80
