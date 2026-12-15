# syntax=docker/dockerfile:1
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

COPY cms.csproj ./
RUN dotnet restore cms.csproj

COPY . .
RUN dotnet publish cms.csproj -c Release -o /app/publish --no-restore /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime

WORKDIR /app
ENV ASPNETCORE_URLS=http://+:5050 \
    ASPNETCORE_ENVIRONMENT=Production \
    DOTNET_RUNNING_IN_CONTAINER=true

COPY --from=build /app/publish ./
COPY --from=build /src/NLog.config ./NLog.config
COPY --from=build /src/Recipes ./Recipes

RUN mkdir -p /app/App_Data /app/wwwroot/media

EXPOSE 5050
ENTRYPOINT ["dotnet", "cms.dll"]
