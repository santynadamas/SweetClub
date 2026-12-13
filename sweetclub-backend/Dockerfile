
# Etapa 1: Compilación
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY . .

RUN dotnet restore GestorProductosApi/TheProduct.presentation.csproj

RUN dotnet publish GestorProductosApi/TheProduct.presentation.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Etapa 2: Ejecución
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080

EXPOSE 8080

ENTRYPOINT ["dotnet", "TheProduct.presentation.dll"]
