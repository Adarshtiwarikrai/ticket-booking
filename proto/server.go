package main

import (
	"context"
	
	"log"
	"net"
	pb "grpc/generated"
	"google.golang.org/grpc"
)
type server struct {
	//struct can only   be assigned to struct
	pb.UnimplementedMyFirstServer
}
func (s*server) GetMenu(menuRequest*pb.MenuRequest,serv  pb.MyFirst_GetMenuServer)error{
 items:=[]*pb.Item{
	&pb.Item{Name:"Pasta",Price:5},
	&pb.Item{Name:"Pizza",Price:7},
	&pb.Item{Name:"Burger",Price:6},
	}	
	for i := range items {
		serv.Send(&pb.MenuResponse{Items: []*pb.Item{items[i]}})
	}
 return nil;
}
func (s *server) PlaceOrder(ctx context.Context, order *pb.Order) (*pb.Receipt, error) {
	return &pb.Receipt{Id: "12345"}, nil
}
func (s *server) GetOrder(ctx context.Context, order *pb.Order) (*pb.OrderStatus, error) {
	return &pb.OrderStatus{OrderId: "12345", Status: "Delivered"}, nil
}
func main(){
	lis, err := net.Listen("tcp", ":3000")
	if err != nil {
		log.Fatalf("failed to listen: %v", err)
	}
	s := grpc.NewServer()
	pb.RegisterMyFirstServer(s, &server{})
	if err := s.Serve(lis); err != nil {
		log.Fatalf("failed to serve: %v", err)

	}
}
