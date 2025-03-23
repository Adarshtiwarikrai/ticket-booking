package main

import (
	"context"
	"io"
	"log"
	
	"time"
    pb "grpc/generated"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)
func main() {
    con,err:= grpc.NewClient("localhost:3000",grpc.WithTransportCredentials(insecure.NewCredentials()))
	if err!=nil{
		log.Fatal(err)
	}
	defer con.Close()
	c:=pb.NewMyFirstClient(con)
	ctx,cancel:=context.WithTimeout(context.Background(),time.Second)
	defer cancel()
	menustream,err:=c.GetMenu(ctx,&pb.MenuRequest{})
	if err != nil {
		log.Fatalf("error calling function SayHello: %v", err)
	}
	 
	  done := make(chan bool)

	 
		var itams []*pb.Item
	go func(){
         for{
			resp,err:=menustream.Recv()
			if err==io.EOF{
				done<-true
				break
			}
			if err!=nil{
			    log.Fatalf("error while receiving stream: %v",err)
			}
			itams=resp.Items
			log.Printf("Received item: %v", resp.Items)
			
			log.Printf("Received item:adfasdf %v", itams)
		}
	}()
	
	<-done
	recept,err:=c.PlaceOrder(ctx,&pb.Order{Items:itams})
	log.Printf("Received order: %v", recept)
	MON,err:=c.GetOrder(ctx,&pb.Order{Items:itams})
	log.Printf("Received order: %v", MON)

}