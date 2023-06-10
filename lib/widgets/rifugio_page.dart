import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/footer.dart';
import 'package:monti_pallidi_website/widgets/restaurant_section.dart';
import 'package:monti_pallidi_website/widgets/rooms_section.dart';
import 'package:monti_pallidi_website/widgets/shuttle_service_section.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: const [
        Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            RoomsSection(),
            RestaurantSection(),
            ShuttleServiceSection(),
            Footer(),
          ],
        ),
      ],
    );
  }
}
