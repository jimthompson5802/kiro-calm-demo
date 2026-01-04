---
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
C4Deployment

    Deployment_Node(deployment, "Architecture", ""){
        Person(the-kiro-user, "The KIRO User", "End user who interacts with the business system")
        Container(the-application, "The Application", "", "Core business application system")
        Container(the-database, "The Database", "", "The Application Database")
    }

    Rel(the-kiro-user,the-application,"Interacts With")
    Rel(the-application,the-database,"Connects To")

    UpdateLayoutConfig($c4ShapeInRow="3", $c4BoundaryInRow="2")
```
## Nodes
    - [The KIRO User](nodes/the-kiro-user)
    - [The Application](nodes/the-application)
    - [The Database](nodes/the-database)

## Relationships
    - [User Interacts With App](relationships/user-interacts-with-app)
    - [App To Database](relationships/app-to-database)


## Flows
     _No flows defined._

## Controls
  _No Controls defined._

## Metadata
  _No Metadata defined._

## Adrs
  _No Adrs defined._
