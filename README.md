# Taller Formativo: Aplicación de Mejores Prácticas (SOLID y Patrones de Diseño)

Este repositorio contiene la solución mejorada y optimizada para el taller formativo de **Arquitectura de Software**. El objetivo principal fue tomar una base de código con múltiples violaciones de diseño y aplicar principios **SOLID** y **Patrones de Diseño** para crear un sistema escalable, mantenible y desacoplado en **ASP.NET Core 8 MVC (C#)**, junto con un simulador interactivo para su despliegue en **Vercel**.

**Autor:** Santty111  
**Repositorio de Mejoras:** [https://github.com/Santty111/tallermejoras.git](https://github.com/Santty111/tallermejoras.git)  
**Despliegue en Vivo (Vercel):** [https://tallermejoras-santty111.vercel.app](https://tallermejoras-santty111.vercel.app) *(o tu enlace de despliegue en Vercel)*

---

## 1. Identificación de Problemas y Diagnóstico Técnico

El código base original presentaba problemas estructurales críticos:
1. **Fallo del Repositorio (Reportado por QA):** La persistencia fallaba porque el controlador realizaba lecturas puenteando el repositorio (accediendo a colecciones estáticas globales directo) mientras que las escrituras se hacían en el repositorio. Además, el repositorio estaba registrado con ciclo de vida `Transient`, recreándose en cada solicitud HTTP y perdiendo el estado.
2. **Dependencia Directa de Implementaciones:** El controlador dependía de clases concretas de creación (`new FordMustangCreator()`), lo que violaba la inversión de dependencias y hacía imposible añadir nuevos modelos de autos sin alterar el código fuente.
3. **Explosión de Atributos por Defecto:** Para cumplir con el requerimiento de negocio de agregar el año y más de 20 nuevas propiedades por defecto a cada vehículo, se corría el riesgo de crear constructores telescópicos, acoplando severamente los modelos `Car` y `Motorcycle`.

---

## 2. Principios SOLID Aplicados

### A. Principio de Responsabilidad Única (SRP)
* **Antes:** El controlador hacía de todo: procesaba peticiones HTTP, creaba los objetos de dominio directamente y controlaba cómo se guardaban los datos.
* **Después:** El controlador `HomeController` ahora solo delega tareas. La instanciación la hacen los creadores (`Creator`), la persistencia la maneja el repositorio (`IVehicleRepository`) y la inicialización compleja de propiedades se delega a `CarBuilder`.

### B. Principio de Abierto / Cerrado (OCP)
* **Antes:** Agregar un nuevo modelo (como el **Ford Escape**) obligaba a añadir una nueva acción en el controlador (`AddEscape`) y modificar la vista HTML, violando el principio.
* **Después:** El controlador está cerrado a modificación. Inyecta una lista genérica `IEnumerable<Creator>`. Al invocar `AddVehicle(string type)`, busca la fábrica que coincide con el string y delega la creación. Para añadir un auto nuevo, solo se crea una nueva fábrica concreta sin modificar el controlador.

### C. Principio de Inversión de Dependencias (DIP)
* **Antes:** El controlador dependía directamente de fábricas concretas y colecciones de datos globales rígidas.
* **Después:** El controlador depende exclusivamente de abstracciones (`IVehicleRepository` y la clase abstracta `Creator`), configuradas e inyectadas en el contenedor IoC (`Startup.cs` / `ServicesConfiguration.cs`).

---

## 3. Patrones de Diseño Implementados

### A. Patrón Repository (Con Inyección de Dependencias)
Se mantiene la interfaz `IVehicleRepository` para separar el acceso a datos del dominio. Debido a que el esquema de la base de datos no está listo, se implementó `InMemoryVehicleRepository` utilizando un `ConcurrentDictionary` para persistir los vehículos temporalmente de forma atómica. Se registró en el contenedor de servicios como **Singleton**, garantizando la consistencia de los datos entre llamadas HTTP.

### B. Factory Method
Se define la abstracción `Creator` con la propiedad `ModelKey` y el método `Create()`. Se crearon los creadores concretos para cada modelo:
* `FordMustangCreator`
* `FordExplorerCreator`
* `FordEscapeCreator` (Nuevo modelo introducido)

### C. Builder Pattern
Para evitar constructores extensos debido a las 20+ propiedades por defecto (ej. Bluetooth, GPS, Aire Acondicionado), se implementó `IVehicleBuilder` y su concreción `CarBuilder`. Este builder define los valores por defecto en su constructor y expone un API fluido (ej: `.SetGPS(true).SetColor("Blue")`) para parametrizar las propiedades deseadas y posteriormente invocar `.Build()`.

---

## 4. Diagrama de Clases (UML)

A continuación se detalla la arquitectura de la solución mediante un diagrama UML:

```mermaid
classDiagram
    class IVehicle {
        <<interface>>
        +StartEngine()
        +StopEngine()
        +AddGas()
        +NeedsGas()
        +IsEngineOn()
    }
    
    class Vehicle {
        <<abstract>>
        +Guid ID
        +string Color
        +string Brand
        +string Model
        +double Gas
        +double FuelLimit
        +int Year
        +bool HasGPS
        +bool HasAirConditioning
        +bool HasBluetooth
        .. 18+ Propiedades ..
        +StartEngine()
        +StopEngine()
        +AddGas()
    }
    
    class Car {
        +int Tires
    }
    
    IVehicle <|.. Vehicle
    Vehicle <|-- Car

    class IVehicleBuilder {
        <<interface>>
        +SetBrand(string brand)
        +SetModel(string model)
        +SetColor(string color)
        +SetGPS(bool hasGPS)
        +SetAirConditioning(bool hasAC)
        .. Setters de Propiedades ..
        +Build() Vehicle
    }
    
    class CarBuilder {
        +Build() Vehicle
    }
    
    IVehicleBuilder <|.. CarBuilder
    CarBuilder ..> Vehicle : instantiates

    class Creator {
        <<abstract>>
        +string ModelKey
        +Create() Vehicle
    }
    
    class FordMustangCreator {
        +Create() Vehicle
    }
    class FordExplorerCreator {
        +Create() Vehicle
    }
    class FordEscapeCreator {
        +Create() Vehicle
    }
    
    Creator <|-- FordMustangCreator
    Creator <|-- FordExplorerCreator
    Creator <|-- FordEscapeCreator
    Creator ..> IVehicleBuilder : usa

    class IVehicleRepository {
        <<interface>>
        +GetVehicles() ICollection~Vehicle~
        +AddVehicle(Vehicle vehicle)
        +Find(string id) Vehicle
    }
    
    class InMemoryVehicleRepository {
        -ConcurrentDictionary~Guid, Vehicle~ _vehicles
    }
    
    IVehicleRepository <|.. InMemoryVehicleRepository
    
    class HomeController {
        -IVehicleRepository _vehicleRepository
        -IEnumerable~Creator~ _creators
        +Index()
        +AddVehicle(string type)
    }
    
    HomeController --> IVehicleRepository
    HomeController --> Creator
```

---

## 5. Instrucciones para Ejecución Local (C# MVC)

1. **Requisitos:** Tener instalado el SDK de .NET 8 (o superior).
2. **Restaurar Dependencias:**
   ```bash
   dotnet restore "Best Practices.sln"
   ```
3. **Ejecutar el Proyecto:**
   ```bash
   dotnet run --project BestPractices
   ```
   *La aplicación se levantará localmente en los puertos indicados en `launchSettings.json` (ej: `http://localhost:5000` o similar).*

---

## 6. Pruebas Unitarias Automatizadas

Se ha implementado una suite de 12 pruebas unitarias en `BestPractices.Tests` que valida las reglas de negocio de los vehículos (arranque sin gasolina, repostaje, límites de tanque), la consistencia del repositorio en memoria, las fábricas y el ensamble correcto de las 20+ propiedades del builder.

Para correr las pruebas:
```bash
dotnet test "Best Practices.sln"
```

*Resultado esperado:*
```text
Correctas! - Con error: 0, Superado: 12, Omitido: 0, Total: 12, Duración: 25 ms
```

---

## 7. Despliegue en Vercel (Simulador de Dashboard)

Debido a que Vercel hospeda sitios estáticos y funciones serverless (no corre servidores ASP.NET Core de forma directa en su CDN), **se diseñó una aplicación homóloga e interactiva en la raíz del repositorio** utilizando:
* **`index.html`**: Interfaz de control y visualización basada en el Home original.
* **`index.css`**: Estilo premium oscuro y dinámico con glassmorphism y micro-animaciones de hover.
* **`index.js`**: Reescritura del modelo de dominio, del patrón `CarBuilder`, de los creadores concretos (fábricas) y del repositorio en memoria para posibilitar una simulación del Core MVC directamente en el navegador del evaluador.

**Para desplegar en Vercel:**
1. Sube este código a tu repositorio de GitHub.
2. Inicia sesión en [Vercel](https://vercel.com) y selecciona **Add New Project**.
3. Importa este repositorio (`tallermejoras`).
4. Deja la configuración por defecto (Vercel detectará el archivo `index.html` en la raíz y lo desplegará de forma inmediata).
