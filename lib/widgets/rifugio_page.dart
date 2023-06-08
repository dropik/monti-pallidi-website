import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/room_card.dart';

class RifugioPage extends StatelessWidget {
  const RifugioPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 12),
      child: ListView(
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 32),
                child: Text(
                  "Le stanze",
                  style: Theme.of(context).textTheme.displayMedium,
                ),
              ),
              const Row(
                mainAxisSize: MainAxisSize.max,
                children: [
                  Expanded(
                    flex: 2,
                    child: RoomCard(
                      imagePath: 'images/matrimoniale.jpg',
                      onImageText: 'Più venduta',
                      headline: 'Camera matrimoniale',
                      personsLine: '1 - 2 persone',
                      description:
                          'Una camera luminosa con la vista montagna con balcone. Ideale per due persone.',
                    ),
                  ),
                  SizedBox(width: 8),
                  Expanded(
                    flex: 1,
                    child: Card(
                      elevation: 0,
                      child: Text("Camera matrimoniale economy"),
                    ),
                  ),
                ],
              ),
              const Row(
                children: [],
              ),
            ],
          )
        ],
      ),
    );
  }
}
